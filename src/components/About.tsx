import React, { useEffect, useRef, useState } from "react";
import { Target, Eye, Heart, Shield, Users, LucideIcon, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface ValueItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  span: string;
}

// --- Component: Spotlight Card (Mouse Tracking) ---
const SpotlightCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition-all duration-500 hover:border-slate-700/50 hover:shadow-2xl hover:shadow-indigo-500/10 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(99, 102, 241, 0.10), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
};

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const content: ValueItem[] = [
    {
      id: "mission",
      icon: Target,
      title: "Our Mission",
      description: "To empower underserved communities through education, healthcare access, skill development, and sustainable livelihoods.",
      span: "col-span-1 md:col-span-2 lg:col-span-6 xl:col-span-3",
    },
    {
      id: "vision",
      icon: Eye,
      title: "Our Vision",
      description: "A just and inclusive society where every individual has the opportunity to live with dignity and purpose.",
      span: "col-span-1 md:col-span-2 lg:col-span-6 xl:col-span-3",
    },
    {
      id: "impact",
      icon: Heart,
      title: "People-Centered",
      description: "We place communities at the heart of every initiative.",
      span: "col-span-1 md:col-span-1 lg:col-span-2",
    },
    {
      id: "integrity",
      icon: Shield,
      title: "Integrity",
      description: "We operate with accountability and responsible stewardship.",
      span: "col-span-1 md:col-span-1 lg:col-span-2",
    },
    {
      id: "collab",
      icon: Users,
      title: "Collaboration",
      description: "We work alongside partners to create lasting change.",
      span: "col-span-1 md:col-span-1 lg:col-span-2",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // 1. Label Animation (Width expansion)
      tl.fromTo(
        ".label-line",
        { width: 0 },
        { width: "2rem", duration: 0.8, ease: "power3.inOut" }
      ).fromTo(
        ".label-text",
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.5 },
        "-=0.4"
      );

      // 2. MASKED REVEAL (The Professional Text Effect)
      // We animate the 'y' of the text inside an overflow-hidden parent
      tl.fromTo(
        ".reveal-text",
        { yPercent: 100, rotateX: 10 },
        {
          yPercent: 0,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out", // Very premium 'snap' easing
        },
        "-=0.6"
      );

      // 3. Description Fade
      tl.fromTo(
        ".desc-text",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.8"
      );

      // 4. Cards Stagger
      tl.fromTo(
        ".bento-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.8"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* --- HEADER SECTION --- */}
        <div ref={headerRef} className="mb-24 max-w-5xl">
          {/* Animated Label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="label-line h-px bg-amber-500 block"></span>
            <span className="label-text text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-bold">
              Who We Are
            </span>
          </div>

          {/* Masked Headline (The "Professional" Look) */}
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.05] tracking-tight">
            {/* Wrapper 1 */}
            <div className="overflow-hidden">
              <div className="reveal-text block">
                Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Purpose.</span>
              </div>
            </div>
            {/* Wrapper 2 */}
            <div className="overflow-hidden">
              <div className="reveal-text block text-slate-500">
                Powered by Community.
              </div>
            </div>
          </h2>

          <p className="desc-text text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed border-l-2 border-slate-800 pl-6">
            Parth Organisation is addressing systemic social challenges through
            sustainable, inclusive, and ethical interventions.
          </p>
        </div>

        {/* --- BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {content.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className={`bento-item h-full ${item.span}`}>
                <SpotlightCard className="h-full group">
                  <div className="flex flex-col h-full justify-between">
                    
                    {/* Header: Icon + Arrow */}
                    <div className="mb-8 flex items-start justify-between">
                      <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 group-hover:bg-indigo-500 text-indigo-400 group-hover:text-white transition-all duration-500">
                        <Icon className="w-6 h-6" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-slate-700 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                        {item.description}
                      </p>
                    </div>

                    {/* Decorative Index */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-[4rem] font-bold text-slate-800/20 leading-none select-none">
                        0{index + 1}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;