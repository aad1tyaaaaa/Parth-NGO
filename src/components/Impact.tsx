import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { Users, MapPin, Trophy, TrendingUp, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Hook: Rolling Number Counter ---
const useRollingNumber = (endValue: string, duration: number = 2) => {
  const numberRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const num = parseInt(endValue.replace(/[^0-9]/g, "")) || 0;
    const suffix = endValue.replace(/[0-9,]/g, "");
    
    const ctx = gsap.context(() => {
      const proxy = { val: 0 };
      
      gsap.to(proxy, {
        val: num,
        duration: duration,
        ease: "power3.out",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top 95%", // Starts earlier to ensure visibility
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.innerText = Math.floor(proxy.val).toLocaleString() + suffix;
          }
        },
      });
    });

    return () => ctx.revert();
  }, [endValue, duration]);

  return { numberRef, triggerRef };
};

// --- Sub-Component: Impact Card ---
const ImpactCard = ({ 
  className, 
  children,
}: { 
  className?: string; 
  children: React.ReactNode;
}) => {
  return (
    <div 
      className={`impact-card relative overflow-hidden rounded-[2rem] bg-slate-900/50 border border-white/10 backdrop-blur-sm flex flex-col transition-all duration-300 ${className}`}
    >
      {/* Background Layer (Z=0) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-30 pointer-events-none z-0" />
      
      {/* Content Layer (Z=10) - Ensures text is ALWAYS on top */}
      <div className="relative z-10 p-8 flex flex-col flex-grow">
        {children}
      </div>
    </div>
  );
};

// --- Sub-Component: Wave Graph (Static SVG) ---
const WaveGraph = () => {
  return (
    <div className="w-full h-24 mt-auto relative z-0 opacity-80">
      <svg 
        viewBox="0 0 400 120" 
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d8b4fe" stopOpacity="1" />
          </linearGradient>
        </defs>
        
        {/* Main Line */}
        <path
          d="M0,100 C50,100 50,40 100,40 C150,40 150,80 200,80 C250,80 250,20 300,20 C350,20 350,60 400,60"
          fill="none"
          stroke="url(#waveGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="400" cy="60" r="8" fill="#d8b4fe" />
      </svg>
    </div>
  );
};

// --- Sub-Component: Map Dots ---
const MapPulse = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-50">
     <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-emerald-500 rounded-full" />
     <div className="absolute top-[60%] left-[70%] w-3 h-3 bg-emerald-500 rounded-full" />
     <div className="absolute top-[40%] left-[50%] w-3 h-3 bg-emerald-500 rounded-full" />
     <div className="absolute top-[75%] left-[30%] w-3 h-3 bg-emerald-500 rounded-full" />
  </div>
);

// --- Main Component ---
const Impact = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Counters
  const meals = useRollingNumber("50,000+");
  const education = useRollingNumber("5,000+");
  const villages = useRollingNumber("100+");
  const success = useRollingNumber("94%");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Safer Animation: Use fromTo so we know exactly where it starts and ends
      // If scrollTrigger fails, it will at least render.
      
      const cards = gsap.utils.toArray(".impact-card");
      
      if (cards.length > 0) {
        gsap.fromTo(cards, 
          { y: 50, opacity: 0 },
          {
            y: 0, 
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".impact-grid",
              start: "top 90%", // Trigger earlier
            },
            clearProps: "all" // CRITICAL: Removes styles after animation so CSS takes over
          }
        );
      }

      gsap.fromTo(".impact-title", 
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-slate-950 text-slate-200 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-4xl impact-title opacity-0">
           <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[1px] bg-amber-500" />
              <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">Measurable Change</span>
           </div>
           <h2 className="text-4xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
             We don't just promise impact. <span className="text-slate-500">We prove it.</span>
           </h2>
        </div>

        {/* Bento Grid */}
        <div className="impact-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          
          {/* Card 1: Meals */}
          <ImpactCard className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-slate-900/60 to-blue-900/20 min-h-[350px]">
             <div className="flex justify-between items-start mb-12">
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Users className="w-8 h-8" />
                </div>
                <ArrowUpRight className="w-6 h-6 text-slate-600" />
             </div>
             
             <div className="mt-auto relative z-10" ref={meals.triggerRef}>
                <h3 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tighter">
                  <span ref={meals.numberRef}>50,000+</span>
                </h3>
                <p className="text-xl text-blue-200 font-medium">Nutritious Meals Served</p>
                <p className="text-sm text-slate-400 mt-4 max-w-sm leading-relaxed">
                  Fighting hunger in the most underserved districts with daily meal programs and ration kits.
                </p>
             </div>
          </ImpactCard>

          {/* Card 2: Villages */}
          <ImpactCard className="md:col-span-2 relative min-h-[250px] bg-slate-900/60">
             <MapPulse /> 
             <div className="relative z-10 flex flex-col h-full justify-between" ref={villages.triggerRef}>
                <div className="flex items-center justify-between mb-8">
                   <p className="text-sm font-bold uppercase tracking-widest text-emerald-500">Geographic Reach</p>
                   <MapPin className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                   <h3 className="text-5xl font-bold text-white mb-2">
                      <span ref={villages.numberRef}>100+</span>
                   </h3>
                   <p className="text-slate-400">Remote Villages Empowered</p>
                </div>
             </div>
          </ImpactCard>

          {/* Card 3: Success Rate */}
          <ImpactCard className="md:col-span-1 bg-gradient-to-b from-slate-900/60 to-purple-900/10 min-h-[250px]">
             <div className="h-full flex flex-col justify-between" ref={success.triggerRef}>
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <TrendingUp className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-5xl font-bold text-white mb-1">
                    <span ref={success.numberRef}>94%</span>
                  </h3>
                  <p className="text-sm text-purple-200">Program Success Rate</p>
                </div>
                <WaveGraph />
             </div>
          </ImpactCard>

          {/* Card 4: Education */}
          <ImpactCard className="md:col-span-1 bg-gradient-to-b from-slate-900/60 to-amber-900/10 min-h-[250px]">
             <div className="h-full flex flex-col justify-between" ref={education.triggerRef}>
                <div className="flex justify-between items-start mb-6">
                   <Trophy className="w-8 h-8 text-amber-400" />
                </div>
                <div>
                   <h3 className="text-5xl font-bold text-white mb-1">
                      <span ref={education.numberRef}>5,000+</span>
                   </h3>
                   <p className="text-sm text-slate-400">Children Educated</p>
                   <div className="w-full bg-slate-800 h-1.5 mt-6 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-[85%] rounded-full" />
                   </div>
                </div>
             </div>
          </ImpactCard>

        </div>
      </div>
    </section>
  );
};

export default Impact;