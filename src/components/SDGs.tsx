import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// --- Assets & Data ---
// UPDATED: Using your local main logo
const SDG_MAIN_LOGO_URL = "/sdg-main-logo.png";

// Helper for official icons (keeping these remote for reliability, or you can download them too)
const getSDGIconUrl = (goalNumber: number) => 
  `https://open-sdg.github.io/sdg-translations/assets/img/goals/en/${goalNumber}.png`;

interface SDGGoal {
  id: number;
  title: string;
  desc: string;
  imgSrc: string;
  span: string; 
}

// 4-Column "Perfect Fit" Grid Logic
const goals: SDGGoal[] = [
  // --- ROW 1 ---
  { 
    id: 1, 
    title: "No Poverty", 
    imgSrc: getSDGIconUrl(1), 
    desc: "Ending poverty in all its forms everywhere.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 2, 
    title: "Zero Hunger", 
    imgSrc: getSDGIconUrl(2), 
    desc: "Achieving food security and improved nutrition.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 3, 
    title: "Good Health", 
    imgSrc: getSDGIconUrl(3), 
    desc: "Ensuring healthy lives and promoting well-being for all ages.", 
    span: "col-span-1 md:col-span-2 lg:col-span-2" // WIDE CARD
  },
  
  // --- ROW 2 ---
  { 
    id: 4, 
    title: "Quality Education", 
    imgSrc: getSDGIconUrl(4), 
    desc: "Inclusive and equitable quality education for all.", 
    span: "col-span-1 md:col-span-2 lg:col-span-2" // WIDE CARD
  },
  { 
    id: 5, 
    title: "Gender Equality", 
    imgSrc: getSDGIconUrl(5), 
    desc: "Achieving gender equality and empowering women.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 6, 
    title: "Clean Water", 
    imgSrc: getSDGIconUrl(6), 
    desc: "Availability and sustainable management of water.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },

  // --- ROW 3 ---
  { 
    id: 8, 
    title: "Decent Work", 
    imgSrc: getSDGIconUrl(8), 
    desc: "Promoting sustained, inclusive economic growth.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 10, 
    title: "Reduced Inequality", 
    imgSrc: getSDGIconUrl(10), 
    desc: "Reducing inequality within and among countries.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 11, 
    title: "Sustainable Cities", 
    imgSrc: getSDGIconUrl(11), 
    desc: "Making cities inclusive, safe, resilient and sustainable.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
  { 
    id: 16, 
    title: "Peace & Justice", 
    imgSrc: getSDGIconUrl(16), 
    desc: "Promoting peaceful and inclusive societies.", 
    span: "col-span-1 md:col-span-1 lg:col-span-1" 
  },
];

// --- Sub-Component: 3D Card ---
const SDGCard = ({ goal }: { goal: SDGGoal }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Animation Refs (using QuickTo for performance)
  const xTo = useRef<gsap.QuickToFunc>();
  const yTo = useRef<gsap.QuickToFunc>();

  useEffect(() => {
    if (!cardRef.current) return;
    xTo.current = gsap.quickTo(cardRef.current, "rotateY", { duration: 0.4, ease: "power3.out" });
    yTo.current = gsap.quickTo(cardRef.current, "rotateX", { duration: 0.4, ease: "power3.out" });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Subtle tilt (max 8deg)
    xTo.current?.((x / rect.width) * 16); 
    yTo.current?.((y / rect.height) * -16);
  };

  const handleMouseLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  return (
    <div className={`h-full perspective-1000 ${goal.span}`}>
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full min-h-[300px] rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-600/50 transition-colors duration-500 overflow-hidden transform-style-3d will-change-transform"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative z-10 p-8 h-full flex flex-col items-center text-center">
          
          {/* Floating Image */}
          <div className="relative w-32 h-32 md:w-36 md:h-36 mb-8 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2 drop-shadow-2xl">
            <img 
              src={goal.imgSrc} 
              alt={goal.title}
              className="w-full h-full object-contain rounded-xl shadow-2xl"
              loading="lazy"
            />
          </div>

          <div className="mt-auto w-full">
            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
              {goal.title}
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
              {goal.desc}
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 text-5xl font-bold text-slate-800/20 pointer-events-none select-none">
            {goal.id}
          </div>
          <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
             <ArrowUpRight className="w-5 h-5 text-amber-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

const SDGs: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation
      gsap.from(".sdg-card-wrapper", {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".sdg-grid",
          start: "top 75%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-900/10 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-block mb-6 relative group cursor-pointer">
            <div className="absolute inset-0 bg-white/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Main Logo using local file */}
            <img 
              src={SDG_MAIN_LOGO_URL} 
              alt="SDG Wheel" 
              className="h-24 w-24 md:h-32 md:w-32 object-contain relative z-10 drop-shadow-2xl hover:rotate-45 transition-transform duration-700 ease-in-out"
            />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Our Commitment to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Global Goals</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            We strategically align our initiatives with the United Nations Sustainable Development Goals to create measurable, lasting impact.
          </p>
        </div>

        {/* THE PERFECT LAYOUT GRID */}
        <div className="sdg-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal) => (
            <div key={goal.id} className={`sdg-card-wrapper ${goal.span}`}>
              <SDGCard goal={goal} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SDGs;