import React, { useEffect, useRef } from "react";
import { Quote, Sparkles, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Data ---
const STORIES = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Engineering Scholar",
    location: "Pune, Maharashtra",
    story: "They didn't just provide financial support—they believed in my dreams when no one else did. Today, I am the first engineer in my family.",
    // Young Indian Female Student
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop", 
    accent: "text-blue-400",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Village Sarpanch",
    location: "Nashik, Rural District",
    story: "The mobile health clinic has been a blessing. Healthcare that once took a full day's journey is now available right here, saving countless lives.",
    // Indian Rural Male/Elder
    image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=800&auto=format&fit=crop",
    accent: "text-emerald-400",
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: 3,
    name: "Meera Patel",
    role: "Entrepreneur",
    location: "Ahmedabad, Gujarat",
    story: "The skill development program taught me tailoring. Today, I run my own boutique and employ three other women from my community.",
    // Indian Female Artisan/Professional
    image: "https://images.unsplash.com/photo-1621784563330-caee0b138a00?q=80&w=800&auto=format&fit=crop",
    accent: "text-amber-400",
    gradient: "from-amber-500/20 to-orange-500/20"
  },
];

// --- Sub-Component: Cinematic Story Card ---
const StoryCard = ({ story }: { story: typeof STORIES[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // QuickTo for high-performance tilt
  const xTo = useRef<gsap.QuickToFunc>();
  const yTo = useRef<gsap.QuickToFunc>();

  useEffect(() => {
    if (!cardRef.current) return;
    
    // Tilt Physics
    xTo.current = gsap.quickTo(cardRef.current, "rotateY", { duration: 0.4, ease: "power3.out" });
    yTo.current = gsap.quickTo(cardRef.current, "rotateX", { duration: 0.4, ease: "power3.out" });

    // Idle Float Animation (Sine Wave)
    gsap.to(cardRef.current, {
      y: -10,
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: Math.random() * 2,
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Tilt
    xTo.current?.((x / rect.width) * 10);
    yTo.current?.((y / rect.height) * -10);

    // Parallax Image
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        x: (x / rect.width) * 10,
        y: (y / rect.height) * 10,
        duration: 0.4,
      });
    }
  };

  const handleMouseLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
    if (imageRef.current) {
      gsap.to(imageRef.current, { x: 0, y: 0, duration: 0.4 });
    }
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full bg-slate-900/60 border border-white/5 rounded-3xl p-8 backdrop-blur-md overflow-hidden transform-style-3d hover:border-white/10 transition-colors duration-500"
      >
        {/* Ambient Gradient */}
        <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${story.gradient} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none`} />

        {/* Huge Quote Mark Background */}
        <Quote className="absolute top-6 right-8 w-24 h-24 text-white/5 rotate-12 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          
          {/* Quote Text */}
          <div className="mb-8 flex-grow">
            <div className={`w-8 h-1 rounded-full ${story.accent.replace('text-', 'bg-')} mb-6 opacity-80`} />
            <p className="text-xl md:text-2xl text-slate-200 font-serif leading-relaxed italic opacity-90">
              "{story.story}"
            </p>
          </div>

          {/* Profile Footer */}
          <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-6">
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-colors">
              <img
                ref={imageRef}
                src={story.image}
                alt={story.name}
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div>
              <h4 className="font-bold text-white text-lg leading-none mb-1">
                {story.name}
              </h4>
              <div className="flex flex-col">
                <span className={`text-xs font-bold uppercase tracking-wider ${story.accent}`}>
                  {story.role}
                </span>
                <span className="text-xs text-slate-500 mt-0.5">
                  {story.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
const Stories = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Text Reveal
      gsap.from(".story-header-text", {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".header-container", start: "top 80%" }
      });

      // Cards Stagger
      gsap.from(".story-card-wrapper", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".stories-grid", start: "top 75%" }
      });
      
      // CTA Reveal
      gsap.from(".stories-cta", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.5,
        scrollTrigger: { trigger: ".stories-grid", start: "bottom 90%" }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stories" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Texture & Decor */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="header-container text-center max-w-3xl mx-auto mb-20">
          <div className="story-header-text inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-6">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Voices of Change</span>
          </div>
          
          <h2 className="story-header-text text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Lives <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Transformed</span>
          </h2>
          
          <p className="story-header-text text-lg text-slate-400 leading-relaxed">
            Behind every number is a human story. Meet the people whose resilience and ambition inspire our work every single day.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="stories-grid grid md:grid-cols-3 gap-8 mb-20">
          {STORIES.map((story, index) => (
            <div key={index} className="story-card-wrapper h-full">
              <StoryCard story={story} index={index} />
            </div>
          ))}
        </div>

        {/* Subtle Footer Link */}
        <div className="stories-cta text-center">
          <a 
            href="mailto:stories@parthorganisation.org" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors group cursor-pointer"
          >
            <span className="text-sm font-medium border-b border-transparent group-hover:border-white transition-all">
              Have a story to share? Contact us
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Stories;