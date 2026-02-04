
import React, { useState } from 'react';
import { NAVY_MOTTO, LIBRARY_INTRO } from '../constants';
import { 
  MessageSquare, Library, Headphones, BookOpen, Mail,
  Shield, Award, Users, Anchor, Zap, Compass, Ship, Settings
} from 'lucide-react';
import VirtualLibrarian from './VirtualLibrarian';
import { ViewState } from '../types';

interface HomePageProps {
  onNavigate: (target: ViewState) => void;
}

const NAVY_HERO_IMAGES = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Indian_Navy_Destroyers_sailing_together.jpg/1280px-Indian_Navy_Destroyers_sailing_together.jpg",
    "https://t4.ftcdn.net/jpg/16/38/92/95/360_F_1638929561_q8ujEhicljQK6RRH8yv6pCdhsbAcTV2V.jpg",
    "https://t3.ftcdn.net/jpg/16/44/31/38/360_F_1644313807_NfpVZICNwCFJvfeEW14EEVW5RML6RAA6.jpg",
    "https://w0.peakpx.com/wallpaper/702/823/HD-wallpaper-ins-trikand-f51-ins-talwar-f40-ins-f40-tabar-talwar-class-frigate-military-ships-indian-frigates-indian-navy.jpg",
];

const BentoItem = ({ title, children, className = "", image, images, icon: Icon }: { title?: string, children?: React.ReactNode, className?: string, image?: string, images?: string[], icon?: React.ElementType }) => (
    <div className={`bg-blue-950 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col relative overflow-hidden group hover:border-yellow-500/50 transition-all ${className}`}>
      {image && (
         <div className="absolute inset-0 z-0">
           <img src={image} alt={title} className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" />
           <div className="absolute inset-0 bg-gradient-to-b from-blue-950/90 via-blue-950/80 to-blue-950"></div>
         </div>
      )}
      {Icon && (
          <div className="absolute top-4 right-4 text-white/5 group-hover:text-yellow-500/20 transition-colors">
              <Icon size={100} />
          </div>
      )}
      <div className="relative z-10 flex-1 flex flex-col">
          {title && <h3 className="text-xl font-display font-bold text-yellow-500 mb-4 uppercase tracking-widest border-b border-white/10 pb-2">{title}</h3>}
          
          {images && images.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mb-4">
                {images.map((img, i) => (
                    <div key={i} className="aspect-video rounded-lg overflow-hidden border border-white/10">
                        <img src={img} alt={`gallery-${i}`} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
          )}

          <div className="text-blue-100/80 leading-relaxed space-y-4 text-sm font-light w-full">
              {children}
          </div>
      </div>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [isLibrarianOpen, setIsLibrarianOpen] = useState(false);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
        setCurrentHeroSlide(prev => (prev + 1) % NAVY_HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const buttonStyle = "bg-yellow-500 text-blue-950 px-4 py-2 rounded font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg flex items-center gap-2";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Presentation Navbar */}
      <nav className="sticky top-0 z-40 text-white shadow-lg border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
                <img src="https://bandishstudios.com/wp-content/uploads/2026/01/SHIVAJI-LOGO.webp" className="h-10 w-10 object-contain" alt="Crest" />
                <div className="text-left">
                    <h1 className="font-display font-bold text-lg tracking-wider text-white">INS SHIVAJI</h1>
                    <p className="text-[10px] text-yellow-400 tracking-widest uppercase font-bold">{NAVY_MOTTO}</p>
                </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
                {[
                    { label: 'Catalogue', view: ViewState.CATALOGUE, icon: <Library size={14}/> },
                    { label: 'Audio Books', view: ViewState.AUDIO_BOOKS, icon: <Headphones size={14}/> },
                    { label: 'Magazines', view: ViewState.MAGAZINES, icon: <BookOpen size={14}/> },
                    { label: 'Contact', view: ViewState.CONTACT_US, icon: <Mail size={14}/> }
                ].map((btn) => (
                    <button 
                      key={btn.view}
                      onClick={() => onNavigate(btn.view)}
                      className={buttonStyle}
                    >
                        {btn.icon}
                        <span>{btn.label}</span>
                    </button>
                ))}
            </div>
        </div>
      </nav>

      {/* Hero Presentation */}
      <header className="relative h-[60vh] bg-blue-950 text-white overflow-hidden flex items-center">
        {NAVY_HERO_IMAGES.map((img, index) => (
            <div 
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentHeroSlide ? 'opacity-40' : 'opacity-0'}`}
            >
                <img src={img} alt="Navy" className={`w-full h-full object-cover scale-110 ${index === currentHeroSlide ? 'animate-pulse' : ''}`} />
            </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-blue-950"></div>
        
        <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
                <div className="flex items-center gap-4 mb-6 animate-in fade-in slide-in-from-left-10 duration-700">
                    <div className="h-1 w-20 bg-yellow-500"></div>
                    <span className="uppercase tracking-[0.4em] font-black text-yellow-500 text-xs">Technical Training Establishment</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-display font-bold mb-4 text-white tracking-tighter drop-shadow-2xl">
                    INS <span className="text-yellow-500">SHIVAJI</span>
                </h2>
                <p className="text-xl font-light text-blue-50 leading-relaxed italic opacity-90 max-w-2xl border-l-4 border-yellow-500 pl-6">
                    {LIBRARY_INTRO}
                </p>
            </div>
        </div>
      </header>

      {/* Main Profile Bento Grid */}
      <section className="py-16 container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-min">
            
            {/* Introduction */}
            <BentoItem title="Introduction" className="md:col-span-2 md:row-span-2" images={[
                "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/The_President%2C_Shri_Ram_Nath_Kovind_presenting_the_President%E2%80%99s_Colour_to_the_INS_Shivaji%2C_in_Lonavala%2C_Maharashtra_on_February_13%2C_2020.jpg/330px-The_President%2C_Shri_Ram_Nath_Kovind_presenting_the_President%E2%80%99s_Colour_to_the_INS_Shivaji%2C_in_Lonavala%2C_Maharashtra_on_February_13%2C_2020.jpg",
                "https://cdnbbsr.s3waas.gov.in/s3kv04de1058e11035a6a516c5a880c144/uploads/2024/09/2024090335.jpeg",
                "https://images.hindustantimes.com/rf/image_size_960x540/HT/p2/2019/03/26/Pictures/_ee3b8bc0-4fa4-11e9-8e24-baca5f997830.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/3/31/Engineers_at_work_in_INS_Shivaji.jpg"
            ]}>
                <p>INS Shivaji is the premier marine engineering training establishment of the Indian Navy, located at Lonavala, Maharashtra, nestled in the Western Ghats. It is responsible for producing and refining the Navy’s Marine Engineers, Electrical Engineers, Weapon Engineers, and advanced technical specialists.</p>
                <p>Unlike operational naval bases on the coast, INS Shivaji is an inland, self-contained technical citadel—focused entirely on education, engineering mastery, discipline, and leadership.</p>
            </BentoItem>

            {/* Origin of the Name */}
            <BentoItem title="Origin of the Name" icon={Anchor}>
                <p>The establishment is named after Chhatrapati Shivaji Maharaj, the founder of the Maratha Navy, one of the earliest indigenous naval forces in India.</p>
                <ul className="list-disc pl-4 space-y-1 mt-2 marker:text-yellow-500">
                    <li>Self-reliance in naval power</li>
                    <li>Indigenous maritime strategy</li>
                    <li>Engineering excellence with warrior ethos</li>
                    <li>Leadership rooted in discipline and innovation</li>
                </ul>
                <p className="mt-2 text-xs italic opacity-80">This name reflects the Indian Navy’s emphasis on indigenous capability and strategic autonomy.</p>
            </BentoItem>

            {/* Location & Geography */}
            <BentoItem title="Location & Geography" icon={Compass}>
                <p><strong>📍 Lonavala, Maharashtra</strong></p>
                <p>Situated between Mumbai and Pune. Part of the Sahyadri (Western Ghats) mountain range. Elevated plateau with cool climate, heavy monsoons.</p>
                <p className="mt-2 font-bold text-yellow-500 text-xs uppercase">Why Lonavala?</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                    <li>Away from coast → focused academic environment</li>
                    <li>Natural terrain ideal for physical training</li>
                    <li>Isolation promotes discipline and cohesion</li>
                    <li>Secure location for advanced technical infrastructure</li>
                </ul>
            </BentoItem>

            {/* Historical Development */}
            <BentoItem title="Historical Development" icon={BookOpen}>
                <p className="font-bold text-yellow-500">Pre-Independence Roots</p>
                <p>Originally conceptualized during British rule for engineering instruction. Early focus: marine propulsion and mechanical systems.</p>
                <p className="font-bold text-yellow-500 mt-2">Post-1947 Expansion</p>
                <p>After independence, the Indian Navy expanded engineering autonomy, reduced dependency on foreign training, and upgraded facilities for indigenous warship propulsion.</p>
                <p className="mt-2 border-l-2 border-yellow-500 pl-2 italic text-xs">INS Shivaji became the technical backbone of the Navy.</p>
            </BentoItem>

            {/* Role in Ecosystem */}
            <BentoItem title="Role in Ecosystem" className="bg-yellow-500 text-blue-950" icon={Users}>
                <p className="text-blue-950 font-bold">INS Shivaji functions as:</p>
                <ul className="space-y-2 mt-2 text-blue-900 font-medium text-xs">
                    <li className="flex items-center gap-2">🧠 Think-tank for naval engineering</li>
                    <li className="flex items-center gap-2">🔧 Training hub for all marine engineers</li>
                    <li className="flex items-center gap-2">🧪 Testing ground for new naval technologies</li>
                    <li className="flex items-center gap-2">🧑‍🏫 Faculty development center</li>
                    <li className="flex items-center gap-2">📚 Curriculum design authority</li>
                </ul>
                <p className="mt-4 text-xs font-bold">Every Indian Navy ship—destroyer, frigate, submarine, aircraft carrier—has engineering officers whose foundation traces back to INS Shivaji.</p>
            </BentoItem>

            {/* Organizational Structure - Text Based (Optional redundancy or detail) */}
            <BentoItem title="Organizational Details" icon={Settings}>
                <p><strong>Command Hierarchy:</strong> Commanded by a Rear Admiral. Supported by Captain (Training), Captain (Administration), Heads of Departments.</p>
                <p className="mt-2 font-bold text-yellow-500">Major Wings</p>
                <ol className="list-decimal pl-4 space-y-1 text-xs">
                    <li>Marine Engineering Wing</li>
                    <li>Electrical Engineering Wing</li>
                    <li>Weapon Engineering Wing</li>
                    <li>Training & Doctrine Wing</li>
                    <li>Physical & Leadership Training Wing</li>
                </ol>
            </BentoItem>

            {/* Training Philosophy */}
            <BentoItem title="Training Philosophy" className="md:col-span-2">
                <p>INS Shivaji follows a <strong>“System-of-Systems”</strong> philosophy:</p>
                <p className="italic border-l-4 border-yellow-500 pl-3 py-1 my-2 bg-blue-900/30">An officer must understand not just a machine, but how every machine interacts under combat conditions.</p>
                <p className="font-bold text-yellow-500">Core Principles</p>
                <div className="grid grid-cols-2 gap-2">
                    <ul className="list-disc pl-4 space-y-1">
                        <li>Hands-on mastery</li>
                        <li>Fault diagnosis under pressure</li>
                        <li>Redundancy & damage control</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                        <li>Leadership in crisis</li>
                        <li>Engineering ethics & safety</li>
                    </ul>
                </div>
            </BentoItem>

            {/* Entry Pathways */}
            <BentoItem title="Entry Pathways">
                <p>Officer Trainees Come From:</p>
                <ul className="list-disc pl-4 space-y-1 mt-2 text-xs">
                    <li>Indian Naval Academy (INA), Ezhimala</li>
                    <li>Technical Entry Schemes</li>
                    <li>University Entry Scheme (UES)</li>
                    <li>Direct commissioning (specialists)</li>
                </ul>
                <p className="mt-2 text-xs">Cadets arrive already trained militarily, and <strong>INS Shivaji transforms them into engineers.</strong></p>
            </BentoItem>

            {/* Departments */}
            <BentoItem title="Departments & Technical Training" className="md:col-span-4" images={[
                "https://www.vidyavision.com/CollegeUploads/Photos/2021-26-10-10-15-35_sj4.jpg",
                "https://media.assettype.com/thebridgechronicle%2F2024-07%2F21aa629c-f5c5-4716-9ce0-6329ae74a847%2FWhatsApp_Image_2024_06_30_at_17_57_23__1_.jpeg?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200",
                "https://www.imu.edu.in/imunew//uploads/images/events/2025/INS_Shivaji.jpg",
                "https://content.jdmagicbox.com/v2/comp/pune/i1/020pxx20.xx20.260113161525.t5i1/catalogue/kqz1fto255buaeb-5dj9tv18d2-250.jpg"
            ]}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/5 p-4 rounded-xl">
                        <h4 className="font-bold text-yellow-500 mb-2 flex items-center gap-2"><Ship size={16}/> Marine Engineering</h4>
                        <p className="text-xs">Thermodynamics, Fluid Mechanics, Heat Transfer, Marine Diesel Engines, Gas Turbine Systems, Steam Propulsion, Shafting & Gearboxes.</p>
                        <p className="text-xs mt-2 opacity-70"><strong>Practical:</strong> Full-scale engine rooms, Cut-section engines, Real-time fault simulation.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl">
                        <h4 className="font-bold text-yellow-500 mb-2 flex items-center gap-2"><Zap size={16}/> Electrical Engineering</h4>
                        <p className="text-xs">Power generation & distribution, High-voltage naval systems, Integrated Power Systems (IPS), Automation & control systems.</p>
                        <p className="text-xs mt-2 opacity-70">Cadets learn to manage floating power stations under combat conditions.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl">
                        <h4 className="font-bold text-yellow-500 mb-2 flex items-center gap-2"><Shield size={16}/> Weapon Engineering</h4>
                        <p className="text-xs">Missile launch systems, Torpedo propulsion, Fire control systems, Naval gun systems, Combat Management Systems (CMS).</p>
                        <p className="text-xs mt-2 opacity-70">Weapon engineers ensure lethality + reliability.</p>
                    </div>
                </div>
            </BentoItem>

            {/* Simulators */}
            <BentoItem title="Simulators & Advanced Labs">
                <p>INS Shivaji hosts some of the most advanced simulators in South Asia:</p>
                <ul className="list-disc pl-4 space-y-1 mt-2 text-xs">
                    <li>Ship propulsion simulators</li>
                    <li>Damage control simulators</li>
                    <li>Electrical grid failure simulators</li>
                    <li>Gas turbine control rooms</li>
                    <li>Engine Room Mock-ups</li>
                </ul>
                <p className="mt-2 text-yellow-500 font-bold text-xs">Training includes induced failures under stress.</p>
            </BentoItem>

            {/* Physical & Military Training */}
            <BentoItem title="Physical & Military Training" className="md:col-span-2" images={[
                "https://pbs.twimg.com/media/GIdPnEaX0AAHvXd.jpg",
                "https://images.assettype.com/thebridgechronicle/import/s3fs-public/news-story/cover-images/3Pune_INS_Shivaji_conducts_u.jpg",
                "https://images.indianexpress.com/2021/05/IMG-20210530-WA0007.jpg"
            ]}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="font-bold text-yellow-500">Physical Regimen</p>
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                            <li>Obstacle courses</li>
                            <li>Endurance runs (hilly terrain)</li>
                            <li>Swimming & lifesaving</li>
                            <li>Drill & parade</li>
                        </ul>
                    </div>
                    <div>
                         <p className="font-bold text-yellow-500">Why It Matters</p>
                         <p className="text-xs">Engineers must fight fires, operate in smoke-filled compartments, manage flooding, and work 24–48 hours during combat or breakdowns.</p>
                    </div>
                </div>
            </BentoItem>

            {/* Daily Life */}
            <BentoItem title="Daily Life of a Trainee">
                <table className="w-full text-xs text-left">
                    <thead>
                        <tr className="border-b border-white/20 text-yellow-500">
                            <th className="py-2">Time</th>
                            <th className="py-2">Activity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <tr><td className="py-1">0500</td><td>Physical training</td></tr>
                        <tr><td className="py-1">0630</td><td>Breakfast</td></tr>
                        <tr><td className="py-1">0730</td><td>Technical classes</td></tr>
                        <tr><td className="py-1">1400</td><td>Labs / Workshops</td></tr>
                        <tr><td className="py-1">Evening</td><td>Sports / Study</td></tr>
                        <tr><td className="py-1">Night</td><td>Prep & maintenance</td></tr>
                    </tbody>
                </table>
                <p className="mt-2 font-bold text-center uppercase tracking-widest text-yellow-500 text-[10px]">Discipline is non-negotiable.</p>
            </BentoItem>

            {/* Key Attributes Group */}
            <BentoItem title="Key Attributes" className="md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-bold text-yellow-500 text-sm">Discipline & Code</h4>
                        <p className="text-xs mb-2">Zero tolerance for negligence. Strict safety protocols. Respect for hierarchy. Engineering accountability. <br/><em className="text-white/60">A single mistake at sea can cost lives and ships.</em></p>
                        
                        <h4 className="font-bold text-yellow-500 text-sm">Indigenous Dev</h4>
                        <p className="text-xs">Make in India naval propulsion. Indigenous gas turbines. Electric propulsion research. Maintenance doctrine for Indian-built warships.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-yellow-500 text-sm">Alumni & Legacy</h4>
                        <p className="text-xs mb-2">Almost every Chief Engineer of the Indian Navy is an alumnus. Alumni have designed warship propulsion, led carrier engineering teams, commanded dockyards.</p>
                        
                        <h4 className="font-bold text-yellow-500 text-sm">Strategic Importance</h4>
                        <p className="text-xs">Ensures operational readiness, engineering superiority, reduced foreign dependency, rapid wartime repair. <br/><em className="text-white/60">Without INS Shivaji, ships don’t sail, fight, or survive.</em></p>
                    </div>
                </div>
            </BentoItem>

            {/* Culture */}
            <BentoItem title="Culture & Traditions" icon={Award}>
                <p>Engineering crest & motto. Passing-out parades. Technical symposiums. Inter-services competitions.</p>
                <p className="mt-2 text-yellow-500 font-bold italic">The culture blends intellect, endurance, and leadership.</p>
            </BentoItem>

            {/* Modernization */}
            <BentoItem title="Modernization & Future">
                <p className="font-bold text-yellow-500">Current Focus Areas</p>
                <ul className="list-disc pl-4 space-y-1 mt-2 text-xs">
                    <li>Integrated electric propulsion</li>
                    <li>AI-assisted diagnostics</li>
                    <li>Cyber-physical security of ship systems</li>
                    <li>Energy efficiency</li>
                    <li>Automation resilience</li>
                </ul>
                <p className="mt-2 text-xs italic">INS Shivaji is evolving for next-generation naval warfare.</p>
            </BentoItem>

            {/* Comparison */}
            <BentoItem title="Comparison">
                <table className="w-full text-xs text-left">
                    <thead>
                        <tr className="border-b border-white/20 text-yellow-500">
                            <th className="py-1">Est.</th>
                            <th className="py-1">Role</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <tr><td className="py-1 font-bold">INA</td><td>Officer induction</td></tr>
                        <tr><td className="py-1 font-bold text-yellow-500">Shivaji</td><td className="text-yellow-500 font-bold">Engineering mastery</td></tr>
                        <tr><td className="py-1 font-bold">Valsura</td><td>Electrical spec.</td></tr>
                        <tr><td className="py-1 font-bold">Dronacharya</td><td>Weapon training</td></tr>
                    </tbody>
                </table>
                <p className="mt-2 text-xs italic opacity-70">INS Shivaji remains unmatched in engineering depth.</p>
            </BentoItem>

            {/* Conclusion */}
            <BentoItem title="Conclusion" className="md:col-span-2 bg-yellow-500 text-blue-950">
                <p className="text-lg font-bold leading-relaxed text-blue-950">INS Shivaji is not just a training base—it is the engineering soul of the Indian Navy.</p>
                <p className="mt-2 text-blue-900">It transforms officers into problem-solvers, leaders, and custodians of warships under the harshest conditions.</p>
                <p className="mt-4 text-blue-950 font-serif italic text-center text-xl border-t border-blue-900/20 pt-4">"A ship may have weapons, but without engineers trained at INS Shivaji, it cannot fight, move, or survive."</p>
            </BentoItem>

            {/* Advanced Section Divider */}
            <div className="md:col-span-3 lg:col-span-4 py-12 text-center">
                <div className="h-px bg-gradient-to-r from-transparent via-blue-950 to-transparent w-full mb-8"></div>
                <h3 className="text-3xl font-display font-black text-blue-950 uppercase tracking-widest mb-2">Advanced Depth</h3>
                <p className="text-yellow-500 text-sm uppercase tracking-widest">Academic Architecture & Operational Linkage</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                    {[
                        "https://content.jdmagicbox.com/v2/comp/mumbai/k5/022pxx22.xx22.180303143456.a7k5/catalogue/r-m-maritime-academy-cbd-belapur-mumbai-merchant-navy-institutes-guqqabzhx4.jpg",
                        "https://eurocourse-images.s3.ap-south-1.amazonaws.com/uploads/ce449130-3dc0-4930-be61-78d97ef60940-engine-room-simulator-course-operational-level-ers-op.jpg",
                        "https://seasystgroup.in/uploads/images/s24.jpg",
                        "https://media.assettype.com/thebridgechronicle%2Fimport%2Fs3fs-public%2Fnews-story%2Fcover-images%2F1Pune_Navy_gets_simulator_re.jpg?auto=format%2Ccompress&dpr=2&fit=max&q=85&w=480"
                    ].map((img, i) => (
                        <div key={i} className="w-full aspect-video rounded-lg border-2 border-blue-950/20 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                            <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="adv-img" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Academic Architecture */}
            <BentoItem title="Academic Architecture">
                <p>Curriculum engineered as a progressive competency ladder. Trainees move from theory → supervised practice → stress-tested execution.</p>
                <div className="mt-2 bg-white/5 p-2 rounded">
                    <p className="font-bold text-yellow-500 text-xs">Core Pedagogical Model</p>
                    <ul className="list-disc pl-4 space-y-1 mt-1 text-xs">
                        <li><strong>Spiral learning:</strong> revisit systems at increasing complexity</li>
                        <li><strong>Failure-first drills:</strong> faults introduced early</li>
                        <li><strong>Cross-discipline:</strong> ME learns power, EE learns propulsion</li>
                        <li><strong>Assessment:</strong> by performance</li>
                    </ul>
                </div>
            </BentoItem>

            {/* Long Term Courses */}
            <BentoItem title="Major Long-Term Courses" className="md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-3 rounded-lg">
                        <h5 className="font-bold text-yellow-500 text-sm">MEO</h5>
                        <p className="text-xs mt-1">Duration: ~45 weeks.<br/>Advanced thermodynamics, Diesel & gas turbine integration.<br/><span className="text-white/60">Officers capable of running entire propulsion plants.</span></p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg">
                         <h5 className="font-bold text-yellow-500 text-sm">EEO</h5>
                        <p className="text-xs mt-1">Duration: ~40–44 weeks.<br/>High-voltage generation, IPMS, EMI/EMC resilience.<br/><span className="text-white/60">Officers who can keep combat systems alive.</span></p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg">
                         <h5 className="font-bold text-yellow-500 text-sm">WEO</h5>
                        <p className="text-xs mt-1">Duration: ~36–40 weeks.<br/>Missile hydraulics, Fire-control sync, Safety interlocks.<br/><span className="text-white/60">Officers responsible for controlled lethality.</span></p>
                    </div>
                </div>
            </BentoItem>

            {/* Short Courses */}
            <BentoItem title="Short Courses">
                <p>Targeted, high-intensity courses for serving officers:</p>
                <ul className="list-disc pl-4 space-y-1 mt-2 text-xs">
                    <li>Gas Turbine Maintenance</li>
                    <li>Advanced Diesel Diagnostics</li>
                    <li>Electrical Safety Audit</li>
                    <li>Platform Management Refresher</li>
                    <li>Damage Control Instructor</li>
                </ul>
                <p className="text-xs mt-2 italic text-yellow-500/80">Often attended before new ship inductions.</p>
            </BentoItem>

            {/* Examination */}
            <BentoItem title="Examination & Evaluation" className="md:col-span-2" images={[
                "https://media.ssbcrack.com/2025/12/VAdm-Sameer-Saxena-Giving-Award-1-1200x801.webp",
                "https://cache.careers360.mobi/media/colleges/social-media/media-gallery/41788/2021/11/19/Campus%20View%20of%20INS%20Shivaji%20Centre%20of%20Marine%20Engineering%20Technology%20Pune_Campus-View.jpg"
            ]}>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <p className="text-sm font-bold text-yellow-500">Assessment Layers</p>
                        <ul className="list-decimal pl-4 space-y-1 text-xs mt-1">
                            <li>Written theory exams</li>
                            <li>Practical system operation</li>
                            <li>Fault diagnosis under time pressure</li>
                            <li>Viva voce (oral boards)</li>
                            <li>Leadership & safety conduct grading</li>
                        </ul>
                    </div>
                    <div className="flex-1 border-l border-white/10 pl-4">
                        <p className="text-sm font-bold text-yellow-500">Failure Philosophy</p>
                        <ul className="list-disc pl-4 space-y-1 text-xs mt-1">
                            <li>Failure permitted during training</li>
                            <li>Repeated failure = remediation</li>
                            <li>Unsafe behavior = immediate action</li>
                            <li>Integrity violations = zero tolerance</li>
                        </ul>
                    </div>
                </div>
            </BentoItem>
            
            {/* Training Infrastructure Group */}
             <BentoItem title="Training Infrastructure" className="md:col-span-2">
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <h4 className="font-bold text-yellow-500 text-sm">Damage Control</h4>
                        <p className="text-xs">DC is treated as engineering combat. Training includes live fire-fighting, flooding compartment drills, smoke management.</p>
                     </div>
                     <div>
                        <h4 className="font-bold text-yellow-500 text-sm">Facilities</h4>
                        <p className="text-xs">Self-contained technical city. Engine halls, electrical substations, water treatment, steam plants, metallurgy labs, precision workshops.</p>
                     </div>
                     <div className="col-span-2 mt-2 pt-2 border-t border-white/10">
                        <h4 className="font-bold text-yellow-500 text-sm">Knowledge Systems</h4>
                        <p className="text-xs">Technical library with OEM docs. Secure intranet portals. Fault-history databases. Lessons from real ship incidents are fed back into training.</p>
                     </div>
                </div>
            </BentoItem>

            {/* Operational Linkage Group */}
            <BentoItem title="Operational Linkage">
                 <h4 className="font-bold text-yellow-500 text-sm">Leadership</h4>
                 <p className="text-xs mb-2">Decision-making under uncertainty. Ethical responsibility. Crew management.</p>
                 
                 <h4 className="font-bold text-yellow-500 text-sm">Fleet Interaction</h4>
                 <p className="text-xs mb-2">Ships report challenges -> Analysis teams study failures -> Training updated.</p>

                 <h4 className="font-bold text-yellow-500 text-sm">Wartime Role</h4>
                 <p className="text-xs">Technical advisory hub. Rapid-response repair teams. Dockyard support.</p>
            </BentoItem>

            {/* Global Comparison */}
            <BentoItem title="Global Comparison">
                <table className="w-full text-xs text-left">
                    <thead>
                        <tr className="border-b border-white/20 text-yellow-500">
                            <th className="py-1">Nation</th>
                            <th className="py-1">Focus</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <tr><td className="py-1">USA</td><td>Nuclear propulsion</td></tr>
                        <tr><td className="py-1">UK</td><td>Marine & aviation</td></tr>
                        <tr><td className="py-1">Russia</td><td>Heavy propulsion</td></tr>
                        <tr><td className="py-1 text-yellow-500 font-bold">India</td><td className="text-yellow-500 font-bold">Multi-propulsion</td></tr>
                    </tbody>
                </table>
                <p className="mt-2 text-xs italic">INS Shivaji stands out for breadth + combat realism.</p>
            </BentoItem>

            {/* Life & Values Group */}
            <BentoItem title="Life & Values" className="md:col-span-2" images={[
                "https://shop.ssbcrack.com/cdn/shop/articles/9d574ab86c1251dec9cc664ace9a3496.webp?v=1766998392&width=1100",
                "https://media.assettype.com/thebridgechronicle%2Fimport%2Fs3fs-public%2Fnews-story%2Fcover-images%2F1shiv_6.jpg?auto=format%2Ccompress&dpr=2&fit=max&q=85&w=480"
            ]}>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                         <h4 className="font-bold text-yellow-500 text-sm">Ethics</h4>
                         <p className="text-xs">No shortcuts. Documentation discipline. Redundancy respect. Crew safety above schedule.</p>
                     </div>
                     <div>
                         <h4 className="font-bold text-yellow-500 text-sm">Resilience</h4>
                         <p className="text-xs">Sleep-deprived drills. Long-duration problem-solving. Simulated cascading failures. <em>Calm engineers in chaos.</em></p>
                     </div>
                 </div>
            </BentoItem>

            {/* Strategic Impact Group */}
            <BentoItem title="Strategic Impact">
                 <ul className="space-y-3">
                     <li>
                         <h4 className="font-bold text-yellow-500 text-xs">Indigenous Integration</h4>
                         <p className="text-[10px]">Officers become technology ambassadors on ships.</p>
                     </li>
                     <li>
                         <h4 className="font-bold text-yellow-500 text-xs">Life After</h4>
                         <p className="text-[10px]">Graduates serve as Fleet Maintenance Heads, R&D Advisors, Shipbuilding consultants.</p>
                     </li>
                     <li>
                         <h4 className="font-bold text-yellow-500 text-xs">Strategic Value</h4>
                         <p className="text-[10px]">Fleet sustainability. Combat endurance. <em>A navy without engineers is a docked fleet.</em></p>
                     </li>
                 </ul>
            </BentoItem>
            
            {/* Common Misconceptions */}
            <BentoItem title="Common Misconceptions">
                <ul className="space-y-2 text-xs">
                    <li>❌ “Only for mechanical” <br/>✅ Electrical & weapon systems are critical</li>
                    <li>❌ “Less combat-oriented” <br/>✅ Engineering decides survivability</li>
                    <li>❌ “Classroom-heavy” <br/>✅ Practical stress dominates</li>
                </ul>
            </BentoItem>

            {/* Final Word */}
            <BentoItem title="Final Word" className="md:col-span-3 bg-blue-900">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h4 className="font-bold text-yellow-500 text-lg mb-2">INS Shivaji in the Ethos</h4>
                        <p className="text-sm">Technical excellence. Quiet professionalism. Crisis leadership. Engineering honor. <strong>It is where ships are kept alive.</strong></p>
                    </div>
                    <div className="border-l border-white/20 pl-6">
                        <h4 className="font-bold text-yellow-500 text-lg mb-2">Closing Perspective</h4>
                        <p className="text-sm italic mb-2">"Weapons win battles. Engineers ensure the battle can be fought."</p>
                        <p className="text-xs opacity-70">INS Shivaji is not measured by medals, but by ships returning safely and systems holding under fire.</p>
                    </div>
                </div>
            </BentoItem>

        </div>
      </section>

      {/* Detailed Footer */}
      <footer className="bg-blue-950 text-white py-20 border-t-8 border-yellow-500 relative overflow-hidden">
        <Anchor size={400} className="absolute -top-20 -right-20 opacity-5 text-yellow-500 pointer-events-none" />
        <div className="container mx-auto px-4 text-center relative z-10">
            <img src="https://bandishstudios.com/wp-content/uploads/2026/01/SHIVAJI-LOGO.webp" className="h-24 w-24 mx-auto mb-8 object-contain" alt="Emblem" />
            <h5 className="font-display text-4xl font-bold tracking-[0.3em] mb-4">INS SHIVAJI</h5>
            <p className="text-yellow-500 font-serif italic text-xl mb-12">"Karmasu Kaushalam" - Skill at Work</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4 mb-16 text-slate-400">
                <div className="space-y-2 border-l border-white/10 pl-6 text-left">
                    <p className="text-xs uppercase font-black text-white/40">Established</p>
                    <p className="text-sm font-bold">15 February 1945</p>
                </div>
                <div className="space-y-2 border-l border-white/10 pl-6 text-left">
                    <p className="text-xs uppercase font-black text-white/40">Location</p>
                    <p className="text-sm font-bold">Lonavala, Maharashtra</p>
                </div>
                <div className="space-y-2 border-l border-white/10 pl-6 text-left">
                    <p className="text-xs uppercase font-black text-white/40">Command</p>
                    <p className="text-sm font-bold">Southern Naval Command</p>
                </div>
            </div>

            <div className="pt-10 border-t border-white/5">
                <p className="text-[10px] text-slate-500 font-mono tracking-[0.5em] uppercase">
                    &copy; {new Date().getFullYear()} STATION LIBRARY • INS SHIVAJI • NAVAL TECHNICAL WING
                </p>
            </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsLibrarianOpen(!isLibrarianOpen)}
        className="fixed bottom-8 right-8 p-5 bg-yellow-500 text-blue-950 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:scale-110 active:scale-95 transition-all z-50 border-4 border-blue-950 group"
      >
        <MessageSquare size={32} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-12 right-0 bg-blue-950 text-yellow-400 text-[10px] font-black px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest shadow-xl pointer-events-none">
            Ask Pustakalayadhyaksh AI
        </span>
      </button>

      <VirtualLibrarian isOpen={isLibrarianOpen} onClose={() => setIsLibrarianOpen(false)} />
    </div>
  );
};

export default HomePage;
