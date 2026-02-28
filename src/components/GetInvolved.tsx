import React, { useEffect, useRef } from "react";
import { Heart, Users, Handshake, Megaphone, ArrowRight, Sparkles, LucideIcon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface WayToInvolve {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  options: string[];
  gradient: string;
  cta: string;
  colSpan: string; // New property for Bento Layout
}

// --- Component: High-Performance Tilt Card ---
const TiltCard = ({ data }: { data: WayToInvolve }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  // Optimization: gsap.quickTo is much more performant for mouse movement
  const xTo = useRef<gsap.QuickToFunc>();
  const yTo = useRef<gsap.QuickToFunc>();
  const rXTo = useRef<gsap.QuickToFunc>();
  const rYTo = useRef<gsap.QuickToFunc>();
  const glareXTo = useRef<gsap.QuickToFunc>();
  const glareYTo = useRef<gsap.QuickToFunc>();

  useEffect(() => {
    if (!cardRef.current || !contentRef.current || !glareRef.current) return;

    // Initialize QuickTo functions
    rXTo.current = gsap.quickTo(cardRef.current, "rotateX", { duration: 0.4, ease: "power2.out" });
    rYTo.current = gsap.quickTo(cardRef.current, "rotateY", { duration: 0.4, ease: "power2.out" });
    
    xTo.current = gsap.quickTo(contentRef.current, "x", { duration: 0.4, ease: "power2.out" });
    yTo.current = gsap.quickTo(contentRef.current, "y", { duration: 0.4, ease: "power2.out" });

    glareXTo.current = gsap.quickTo(glareRef.current, "x", { duration: 0.4, ease: "power2.out" });
    glareYTo.current = gsap.quickTo(glareRef.current, "y", { duration: 0.4, ease: "power2.out" });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (Max tilt 8deg)
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    // Apply via QuickTo
    rXTo.current?.(rotateX);
    rYTo.current?.(rotateY);
    
    // Parallax Content
    xTo.current?.((x - centerX) * 0.05);
    yTo.current?.((y - centerY) * 0.05);

    // Move Glare (Opposite direction for realistic reflection)
    glareXTo.current?.((x - centerX) * 0.8);
    glareYTo.current?.((y - centerY) * 0.8);
  };

  const handleMouseLeave = () => {
    // Reset all
    rXTo.current?.(0);
    rYTo.current?.(0);
    xTo.current?.(0);
    yTo.current?.(0);
    glareXTo.current?.(0);
    glareYTo.current?.(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full rounded-[2rem] bg-slate-900 border border-slate-800/60 hover:border-slate-600/50 transition-colors duration-500 transform-style-3d will-change-transform overflow-hidden"
    >
      {/* 1. Ambient Gradient Blob */}
      <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${data.gradient} blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none`} />

      {/* 2. Glare Layer (Moves with mouse) */}
      <div 
        ref={glareRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
        style={{
          background: "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%)",
        }}
      />

      {/* 3. Content */}
      <div ref={contentRef} className="relative h-full p-8 md:p-10 flex flex-col z-10">
        
        {/* Header Row */}
        <div className="flex items-start justify-between mb-8">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${data.gradient} shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-500`}>
            <data.icon className="w-8 h-8 text-white" />
          </div>
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0">
             <ArrowUpRight className="w-5 h-5 text-slate-300" />
          </div>
        </div>

        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
          {data.title}
        </h3>
        
        <p className="text-slate-400 text-base leading-relaxed mb-10 flex-grow max-w-sm">
          {data.description}
        </p>

        {/* Action Area */}
        <div className="mt-auto border-t border-white/5 pt-8">
            <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8">
              {data.options.map((option, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${data.gradient}`} />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{option}</span>
                </div>
              ))}
            </div>

            <Button 
              variant="ghost" 
              className="w-full justify-between h-14 rounded-xl bg-white/5 border border-white/5 text-slate-200 hover:bg-white/10 hover:text-white group-hover:border-white/20 transition-all"
            >
              <span className="font-semibold tracking-wide">{data.cta}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
        </div>
      </div>
    </div>
  );
};

// --- Main Section ---
const GetInvolved: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const ways: WayToInvolve[] = [
    {
      id: "donate",
      icon: Heart,
      title: "Make a Donation",
      description: "Fuel our mission. Your contribution directly funds field programs, providing immediate relief.",
      options: ["Tax Deductible", "Monthly Impact", "Transparent"],
      gradient: "from-pink-500 to-rose-600",
      cta: "Donate Now",
      colSpan: "md:col-span-2", // Wide Card
    },
    {
      id: "volunteer",
      icon: Users,
      title: "Volunteer",
      description: "Join our dedicated team. We need boots on the ground and brains in the boardroom.",
      options: ["Remote", "Field Work"],
      gradient: "from-amber-400 to-orange-600",
      cta: "Join Us",
      colSpan: "md:col-span-1", // Standard Card
    },
    {
      id: "partner",
      icon: Handshake,
      title: "Partner",
      description: "Collaborate with us through corporate partnerships or institutional grants.",
      options: ["CSR", "Co-branding"],
      gradient: "from-cyan-400 to-blue-600",
      cta: "Partner Up",
      colSpan: "md:col-span-1", // Standard Card
    },
    {
      id: "advocate",
      icon: Megaphone,
      title: "Advocate",
      description: "Amplify our message. Use your voice to raise awareness about critical issues in your community.",
      options: ["Digital Kits", "Ambassador Program", "Fundraising"],
      gradient: "from-violet-500 to-purple-600",
      cta: "Start Advocating",
      colSpan: "md:col-span-2", // Wide Card
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Reveal (Masked)
      gsap.from(".reveal-text", {
        y: 100,
        opacity: 0,
        rotateX: 20,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
      });

      // 2. Bento Grid Stagger
      gsap.from(".bento-card", {
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ".bento-grid", start: "top 75%" }
      });

      // 3. CTA Banner Parallax
      gsap.fromTo(".cta-banner-bg", 
        { y: -50 }, 
        { y: 50, ease: "none", scrollTrigger: {
            trigger: ".cta-container",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          } 
        }
      );

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="get-involved" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Ambient Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      
      {/* Floating Orbs */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* --- Header --- */}
        <div className="max-w-4xl mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/80 backdrop-blur-md mb-8 reveal-text">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">Join the Movement</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
            <div className="overflow-hidden"><span className="block reveal-text">Be the Catalyst</span></div>
            <div className="overflow-hidden"><span className="block reveal-text text-slate-600">for Real Change.</span></div>
          </h2>
          
          <p className="text-xl text-slate-400 leading-relaxed max-w-2xl reveal-text border-l-2 border-slate-800 pl-6">
            Choose the path that resonates with you. Every action creates ripples of positive impact.
          </p>
        </div>

        {/* --- Bento Grid Layout --- */}
        {/* We use a 3-column grid on desktop to create the asymmetrical look */}
        <div className="bento-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {ways.map((way) => (
            <div key={way.id} className={`bento-card ${way.colSpan} h-[500px]`}>
              <TiltCard data={way} />
            </div>
          ))}
        </div>

        {/* --- Holographic CTA Banner --- */}
        <div className="cta-container relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
            {/* Parallax Background */}
            <div className="cta-banner-bg absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-600 opacity-20 scale-110" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay" />
            
            <div className="relative z-10 p-16 md:p-24 text-center flex flex-col items-center">
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight drop-shadow-lg">
                    Ready to Start?
                </h3>
                <p className="text-indigo-100/90 mb-12 max-w-xl mx-auto text-lg md:text-xl font-medium">
                    Join 5,000+ changemakers who are already making a difference today.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
                    <Button size="lg" className="h-16 px-10 text-lg rounded-full bg-white text-indigo-950 hover:bg-indigo-50 hover:scale-105 transition-all duration-300 shadow-xl shadow-indigo-500/20 font-bold">
                        Donate Now
                        <Heart className="w-5 h-5 ml-2 fill-indigo-950" />
                    </Button>
                    <Button variant="outline" size="lg" className="h-16 px-10 text-lg rounded-full border-white/30 text-white hover:bg-white/10 backdrop-blur-md transition-all">
                        Volunteer
                    </Button>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default GetInvolved;